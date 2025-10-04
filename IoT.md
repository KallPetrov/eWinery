# ✅ **Пълен списък на IoT протоколи (по категории)**

---

## 🔌 **1. Физически и Канален Слой (Physical & Data Link Layer)**

| Протокол                              | Характеристики                             |
| ------------------------------------- | ------------------------------------------ |
| **Wi-Fi (IEEE 802.11 a/b/g/n/ac/ax)** | Безжична комуникация, висок капацитет      |
| **Bluetooth Classic**                 | До 100 метра, ниска консумация             |
| **Bluetooth Low Energy (BLE)**        | Оптимизиран за ниска мощност               |
| **Zigbee (IEEE 802.15.4)**            | Mesh поддръжка, до 250 kbps                |
| **Z-Wave**                            | Подобен на Zigbee, smart home ориентиран   |
| **LoRa**                              | Дълъг обхват, нисък битрейт                |
| **LoRaWAN**                           | Мрежов протокол върху LoRa                 |
| **NB-IoT (Narrowband IoT)**           | Използва мобилни мрежи, нисък разход       |
| **LTE-M (Cat-M1)**                    | Подобен на NB-IoT, но с по-висок капацитет |
| **Sigfox**                            | Ултра ниска мощност, нисък битрейт         |
| **6LoWPAN**                           | IPv6 over IEEE 802.15.4                    |
| **Thread**                            | IPv6, mesh, smart home фокусиран           |
| **IEEE 802.15.4**                     | Основата за Zigbee, Thread и др.           |
| **RFID**                              | За близка комуникация, идентификация       |
| **NFC (Near Field Communication)**    | Много кратък обхват (до 10 см)             |
| **Infrared (IrDA)**                   | Оптична комуникация                        |
| **Ethernet**                          | Кабелна, стабилна връзка                   |
| **CAN Bus**                           | Използва се в автомобили и индустрия       |
| **PLC (Power Line Communication)**    | През електрическата мрежа                  |

---

## 🌐 **2. Мрежов и Транспортен слой (Network & Transport Layer)**

| Протокол                                                    | Характеристики                   |
| ----------------------------------------------------------- | -------------------------------- |
| **IPv4 / IPv6**                                             | Основата на интернет протоколите |
| **UDP (User Datagram Protocol)**                            | Бърз, но ненадежден              |
| **TCP (Transmission Control Protocol)**                     | Надежден, с проверка на грешки   |
| **ICMP / ICMPv6**                                           | Диагностика и контрол            |
| **RPL (Routing Protocol for Low-Power and Lossy Networks)** | Специализиран за IoT мрежи       |
| **NAT64 / DNS64**                                           | IPv6 ↔ IPv4 преобразувания       |
| **6LoWPAN**                                                 | IPv6 върху IEEE 802.15.4         |
| **GRE / L2TP / PPPoE**                                      | Тунелиране и encapsulation       |

---

## 📡 **3. Протоколи за съобщения и приложения (Application Layer Protocols)**

| Протокол                                                       | Характеристики                              |
| -------------------------------------------------------------- | ------------------------------------------- |
| **MQTT (Message Queuing Telemetry Transport)**                 | Publish/subscribe, ниска мощност            |
| **MQTT-SN (Sensor Networks)**                                  | Адаптирана версия за constrained устройства |
| **CoAP (Constrained Application Protocol)**                    | RESTful, подобен на HTTP, върху UDP         |
| **HTTP / HTTPS**                                               | Стандартен уеб протокол, REST API           |
| **WebSockets**                                                 | Двунасочена комуникация през HTTP           |
| **AMQP (Advanced Message Queuing Protocol)**                   | Enterprise messaging                        |
| **XMPP (Extensible Messaging and Presence Protocol)**          | XML-базиран, чат и IoT                      |
| **DDS (Data Distribution Service)**                            | Real-time, силно мащабируем                 |
| **LwM2M (Lightweight M2M)**                                    | Устройство-мениджмънт, базиран на CoAP      |
| **OPC UA (Open Platform Communications Unified Architecture)** | Индустриален протокол                       |
| **BACnet**                                                     | Автоматизация на сгради                     |
| **Modbus (TCP/RTU/ASCII)**                                     | Индустриален, широко използван              |
| **KNX**                                                        | Умни сгради                                 |
| **SMQ (Scalable Message Queuing)**                             | Подобен на MQTT, real-time                  |
| **SOAP / REST**                                                | Уеб услуги                                  |
| **O-MI / O-DF (Open Messaging Interface / Open Data Format)**  | IoT стандарти за данни                      |

---

## 🔧 **4. Протоколи за управление и откриване (Device Management & Discovery)**

| Протокол                                     | Характеристики                          |
| -------------------------------------------- | --------------------------------------- |
| **mDNS (Multicast DNS)**                     | Локално DNS разпознаване                |
| **DNS-SD (DNS Service Discovery)**           | Сервизно откриване                      |
| **SSDP (Simple Service Discovery Protocol)** | Част от UPnP                            |
| **UPnP (Universal Plug and Play)**           | Автоматично откриване и управление      |
| **TR-069 / TR-369**                          | Device management от разстояние         |
| **OMA-DM**                                   | Open Mobile Alliance Device Management  |
| **Bonjour (Apple)**                          | mDNS-базиран, откриване в локална мрежа |
| **Zeroconf**                                 | Откриване без конфигурация              |

---

## 🔐 **5. Протоколи за сигурност (Security Protocols)**

| Протокол                                            | Характеристики               |
| --------------------------------------------------- | ---------------------------- |
| **TLS (Transport Layer Security)**                  | Шифроване на TCP трафик      |
| **DTLS (Datagram TLS)**                             | Шифроване за UDP             |
| **SSL (Secure Sockets Layer)**                      | По-стара версия на TLS       |
| **IPSec**                                           | IP-ниво криптиране           |
| **OAuth 2.0**                                       | Авторизация за достъп до API |
| **JWT (JSON Web Tokens)**                           | За удостоверяване            |
| **IEEE 802.1X**                                     | Контрол на достъп в мрежи    |
| **SRTP (Secure RTP)**                               | За аудио/видео комуникация   |
| **PKI (Public Key Infrastructure)**                 | За управление на сертификати |
| **SASL (Simple Authentication and Security Layer)** | За аутентикация на протоколи |

---

## 🏭 **6. Индустриални IoT (IIoT) протоколи**

| Протокол              | Използване                          |
| --------------------- | ----------------------------------- |
| **Modbus (RTU, TCP)** | PLC, SCADA системи                  |
| **PROFINET**          | Автоматизация, Siemens              |
| **EtherCAT**          | Реално време в индустрията          |
| **CANopen**           | Автомобили и машини                 |
| **DeviceNet**         | Автоматизация                       |
| **OPC UA**            | Мащабируем, крос-платформен         |
| **DNP3**              | Енергетика и SCADA                  |
| **HART Protocol**     | Индустриални сензори                |
| **IEC 61850**         | Енергийни системи                   |
| **IEC 60870-5-104**   | SCADA в електрически мрежи          |
| **ISA100.11a**        | Безжична индустриална автоматизация |
| **WirelessHART**      | Индустриална мрежа за сензори       |

---

## 🎯 **7. IoT Стандарти и фреймуърци**

| Стандарт / Фреймуърк                   | Организация / описание                           |
| -------------------------------------- | ------------------------------------------------ |
| **oneM2M**                             | Глобален IoT стандарт                            |
| **FIWARE**                             | Open-source платформа                            |
| **AllJoyn**                            | Qualcomm – вече остарял                          |
| **Thread Group**                       | IPv6 mesh за smart home                          |
| **Open Connectivity Foundation (OCF)** | IoT интероперабилност                            |
| **Zigbee Alliance (CSA)**              | Разработват Zigbee, Matter и др.                 |
| **Matter (бивш Project CHIP)**         | Умен дом стандарт, съвместимост между устройства |

