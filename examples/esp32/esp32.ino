// dash-ui's ESP32 example: the board serves its own page (examples/esp32/index.html with the small kit in it, gzipped,
// from page.h) and what it says at GET /status, every time the page asks (every 3 s). The page only reads: nothing here
// changes a pin, and nothing asks for a password, so keep the board on a network you trust.
//
// Put esp32.ino and page.h in a folder named esp32, set your network below, and upload it as any sketch. Then open the
// address it prints on the serial monitor (115200 baud), or http://esp32-board.local/ where mDNS works.
//
// Written for the Arduino core for the ESP32 (arduino-esp32) 4.0.0, from its source: WebServer's send_P and sendHeader,
// WiFi, ESP and temperatureRead are the same in 3.3.13. It has not been compiled here, nor run on a board: if it doesn't
// build on yours, say so (and which core you have).
//
// What the page wants from the board:
//   GET /         the page, as page.h has it: Content-Type: text/html; charset=utf-8 and Content-Encoding: gzip
//   GET /status   JSON, as below. Every field may be missing; the page shows what is there.
//     { "name": "esp32-board",          a name for the board (the page's heading)
//       "model": "ESP32-S3",            the chip
//       "firmware": "1.0.0",            yours
//       "sdk": "v5.5",                  ESP-IDF's version
//       "ip": "192.0.2.40",             the board's address (the page blurs it until clicked)
//       "rssi": -61,                    the Wi-Fi signal, in dBm
//       "uptime": 93784,                seconds since the board started
//       "heap": { "free": 187000, "min": 151000, "total": 327680 },    bytes: free now, the least since the start, all
//       "readings": [ { "label": "Chip", "value": 41.5, "unit": "°C" } ] }   anything you measure: add your sensors here
// The page is made again with node tools/small.mjs, which also writes page.h; this file is not generated.
#include <Arduino.h>
#include <WiFi.h>
#include <WebServer.h>
#include <ESPmDNS.h>
#include <esp_timer.h>
#include "page.h"

const char *WIFI_NAME = "your-network";       // your network's name and password (don't share a copy with yours in it)
const char *WIFI_PASSWORD = "your-password";
const char *NAME = "esp32-board";             // the board's name on the page and on the network: letters, digits and -
const char *FIRMWARE = "1.0.0";

WebServer server(80);

void sendPage() {
  // the bytes in page.h are gzipped already: the browser unzips them, the board only sends them
  server.sendHeader("Content-Encoding", "gzip");
  server.sendHeader("Cache-Control", "no-cache");  // (a new upload's page shows at once)
  server.send_P(200, "text/html; charset=utf-8", (const char *)DASH_PAGE, DASH_PAGE_LEN);
}

void sendStatus() {
  char chip[16];
  float t = temperatureRead();  // the chip's own sensor: a rough number, and NAN on a chip without one
  if (isnan(t)) strcpy(chip, "null");
  else snprintf(chip, sizeof chip, "%.1f", t);

  char json[512];
  int n = snprintf(json, sizeof json,
    "{\"name\":\"%s\",\"model\":\"%s\",\"firmware\":\"%s\",\"sdk\":\"%s\",\"ip\":\"%s\",\"rssi\":%d,\"uptime\":%lu,"
    "\"heap\":{\"free\":%lu,\"min\":%lu,\"total\":%lu},"
    "\"readings\":[{\"label\":\"Chip\",\"value\":%s,\"unit\":\"\\u00b0C\"}]}",
    NAME, ESP.getChipModel(), FIRMWARE, ESP.getSdkVersion(), WiFi.localIP().toString().c_str(), (int)WiFi.RSSI(),
    (unsigned long)(esp_timer_get_time() / 1000000ULL),
    (unsigned long)ESP.getFreeHeap(), (unsigned long)ESP.getMinFreeHeap(), (unsigned long)ESP.getHeapSize(), chip);
  if (n < 0 || n >= (int)sizeof json) {  // (more readings than fit: make json bigger)
    server.send(500, "text/plain", "The status doesn't fit");
    return;
  }
  server.sendHeader("Cache-Control", "no-store");
  server.send(200, "application/json", json);
}

void setup() {
  Serial.begin(115200);
  WiFi.setHostname(NAME);  // (before the Wi-Fi starts)
  WiFi.mode(WIFI_STA);
  WiFi.begin(WIFI_NAME, WIFI_PASSWORD);
  Serial.print("Connecting");
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  Serial.print("\nThe page: http://");
  Serial.println(WiFi.localIP());
  if (MDNS.begin(NAME)) Serial.printf("and http://%s.local/\n", NAME);

  server.on("/", HTTP_GET, sendPage);
  server.on("/status", HTTP_GET, sendStatus);
  server.onNotFound([]() { server.send(404, "text/plain", "Not found"); });
  server.begin();
}

void loop() {
  server.handleClient();
  delay(2);  // (lets the Wi-Fi's own work run)
}
