/**
 * @fileOverview Institutional Identity Registry.
 * Restored from authoritative source chunks 7-8 and expanded with Top 10 Universities.
 */
import { Institution } from '../types';

export const INSTITUTIONAL_IDENTITIES: Record<string, Institution> = {
  // --- EXCHANGES ---
  KRX: { id: "KRX", name: "KRX (Korea Exchange)", country: "KR", type: "EXCHANGE" },
  GPW: { id: "GPW", name: "GPW (Warsaw Stock Exchange)", country: "PL", type: "EXCHANGE" },
  CSE_LK: { id: "CSE_LK", name: "CSE (Colombo Stock Exchange)", country: "LK", type: "EXCHANGE" },
  PSX: { id: "PSX", name: "PSX (Pakistan Stock Exchange)", country: "PK", type: "EXCHANGE" },
  NSE: { id: "NSE", name: "NSE (National Stock Exchange of India)", country: "IN", type: "EXCHANGE" },
  BSE: { id: "BSE", name: "BSE (Bombay Stock Exchange)", country: "IN", type: "EXCHANGE" },
  JPX: { id: "JPX", name: "JPX (Tokyo Stock Exchange / Osaka Exchange derivatives)", country: "JP", type: "EXCHANGE" },
  NASDAQ_US: { id: "NASDAQ_US", name: "Nasdaq U.S. Equity & Options Markets", country: "US", type: "EXCHANGE" },
  NYSE_US: { id: "NYSE_US", name: "New York Stock Exchange", country: "US", type: "EXCHANGE" },
  TMX: { id: "TMX", name: "TMX Group — TSX / TSXV / Montréal Exchange", country: "CA", type: "EXCHANGE" },
  ASX: { id: "ASX", name: "ASX — Australian Securities Exchange", country: "AU", type: "EXCHANGE" },
  HKEX: { id: "HKEX", name: "Hong Kong Exchanges and Clearing", country: "HK", type: "EXCHANGE" },
  LSE_EXCHANGE: { id: "LSE_EXCHANGE", name: "London Stock Exchange", country: "GB", type: "EXCHANGE" },
  SGX: { id: "SGX", name: "SGX (Singapore Exchange)", country: "SG", type: "EXCHANGE" },
  CBOE_US: { id: "CBOE_US", name: "Cboe Global Markets — U.S. Equities", country: "US", type: "EXCHANGE" },
  ICE_MARKETS: { id: "ICE_MARKETS", name: "Intercontinental Exchange (ICE)", country: "US", type: "EXCHANGE" },
  CME_GROUP: { id: "CME_GROUP", name: "CME Group — Trading & Clearing", country: "US", type: "EXCHANGE" },
  IIBX: { id: "IIBX", name: "India International Bullion Exchange", country: "IN", type: "EXCHANGE" },
  SIX: { id: "SIX", name: "SIX Swiss Exchange", country: "CH", type: "EXCHANGE" },
  EURONEXT: { id: "EURONEXT", name: "Euronext Cash & Derivatives Markets", country: "EU", type: "EXCHANGE" },
  XETRA: { id: "XETRA", name: "Deutsche Börse Xetra", country: "DE", type: "EXCHANGE" },
  BURSA_MALAYSIA: { id: "BURSA_MALAYSIA", name: "Bursa Malaysia", country: "MY", type: "EXCHANGE" },
  IDX: { id: "IDX", name: "Indonesia Stock Exchange", country: "ID", type: "EXCHANGE" },
  SET_TH: { id: "SET_TH", name: "Stock Exchange of Thailand", country: "TH", type: "EXCHANGE" },
  HNX: { id: "HNX", name: "Hanoi Stock Exchange", country: "VN", type: "EXCHANGE" },
  PSE_PH: { id: "PSE_PH", name: "Philippine Stock Exchange", country: "PH", type: "EXCHANGE" },
  SSE_CN: { id: "SSE_CN", name: "Shanghai Stock Exchange", country: "CN", type: "EXCHANGE" },
  TWSE: { id: "TWSE", name: "Taiwan Stock Exchange", country: "TW", type: "EXCHANGE" },
  B3_BR: { id: "B3_BR", name: "B3 — Brasil Bolsa Balcão", country: "BR", type: "EXCHANGE" },
  TADAWUL: { id: "TADAWUL", name: "Saudi Exchange (Tadawul)", country: "SA", type: "EXCHANGE" },
  JSE: { id: "JSE", name: "Johannesburg Stock Exchange", country: "ZA", type: "EXCHANGE" },
  NZX: { id: "NZX", name: "NZX — New Zealand's Exchange", country: "NZ", type: "EXCHANGE" },
  BMV_MX: { id: "BMV_MX", name: "Bolsa Mexicana de Valores", country: "MX", type: "EXCHANGE" },
  BORSA_ITALIANA: { id: "BORSA_ITALIANA", name: "Borsa Italiana", country: "IT", type: "EXCHANGE" },
  BME: { id: "BME", name: "Madrid Stock Exchange", country: "ES", type: "EXCHANGE" },
  OMX_STO: { id: "OMX_STO", name: "Nasdaq Stockholm", country: "SE", type: "EXCHANGE" },
  QSE: { id: "QSE", name: "Qatar Stock Exchange", country: "QA", type: "EXCHANGE" },
  EGX: { id: "EGX", name: "The Egyptian Exchange", country: "EG", type: "EXCHANGE" },
  ASE_JO: { id: "ASE_JO", name: "Amman Stock Exchange", country: "JO", type: "EXCHANGE" },

  // --- UNIVERSITIES ---
  HARVARD: { id: "HARVARD", name: "Harvard University", country: "US", type: "UNIVERSITY" },
  STANFORD: { id: "STANFORD", name: "Stanford University", country: "US", type: "UNIVERSITY" },
  MIT: { id: "MIT", name: "Massachusetts Institute of Technology (MIT)", country: "US", type: "UNIVERSITY" },
  YALE: { id: "YALE", name: "Yale University", country: "US", type: "UNIVERSITY" },
  COLUMBIA: { id: "COLUMBIA", name: "Columbia University", country: "US", type: "UNIVERSITY" },
  OXFORD: { id: "OXFORD", name: "University of Oxford", country: "GB", type: "UNIVERSITY" },
  CAMBRIDGE: { id: "CAMBRIDGE", name: "University of Cambridge", country: "GB", type: "UNIVERSITY" },
  UCL: { id: "UCL", name: "University College London (UCL)", country: "GB", type: "UNIVERSITY" },
  IMPERIAL: { id: "IMPERIAL", name: "Imperial College London", country: "GB", type: "UNIVERSITY" },
  LSE: { id: "LSE", name: "London School of Economics (LSE)", country: "GB", type: "UNIVERSITY" },

  // --- CENTRAL BANKS ---
  FED_SERVICES: { id: "FED_SERVICES", name: "Federal Reserve Financial Services", country: "US", type: "PAYMENT_SYSTEM" },
  BOJ: { id: "BOJ", name: "Bank of Japan", country: "JP", type: "CENTRAL_BANK" },
  BANK_OF_CANADA: { id: "BANK_OF_CANADA", name: "Bank of Canada", country: "CA", type: "CENTRAL_BANK" },
  RBA: { id: "RBA", name: "Reserve Bank of Australia", country: "AU", type: "CENTRAL_BANK" },
  PBOC: { id: "PBOC", name: "People's Bank of China", country: "CN", type: "CENTRAL_BANK" },
  BOE: { id: "BOE", name: "Bank of England", country: "GB", type: "CENTRAL_BANK" },
  SAMA: { id: "SAMA", name: "Saudi Central Bank", country: "SA", type: "CENTRAL_BANK" },
  MAS: { id: "MAS", name: "Monetary Authority of Singapore", country: "SG", type: "CENTRAL_BANK" },
  HKMA: { id: "HKMA", name: "Hong Kong Monetary Authority", country: "HK", type: "CENTRAL_BANK" },
  SARB: { id: "SARB", name: "South African Reserve Bank", country: "ZA", type: "CENTRAL_BANK" },
  CBUAE: { id: "CBUAE", name: "Central Bank of the UAE", country: "AE", type: "CENTRAL_BANK" },
  BI: { id: "BI", name: "Bank Indonesia", country: "ID", type: "CENTRAL_BANK" },
  ECB: { id: "ECB", name: "European Central Bank", country: "EU", type: "CENTRAL_BANK" },

  // --- PORTS ---
  JNPA: { id: "JNPA", name: "Jawaharlal Nehru Port Authority", country: "IN", type: "PORT_AUTHORITY" },
  MUMBAI_PORT: { id: "MUMBAI_PORT", name: "Mumbai Port Authority", country: "IN", type: "PORT_AUTHORITY" },
  PORT_ROTTERDAM: { id: "PORT_ROTTERDAM", name: "Port of Rotterdam", country: "NL", type: "PORT_AUTHORITY" },
  PORT_SHANGHAI: { id: "PORT_SHANGHAI", name: "Port of Shanghai", country: "CN", type: "PORT_AUTHORITY" },
  PORT_SINGAPORE: { id: "PORT_SINGAPORE", name: "Port of Singapore", country: "SG", type: "PORT_AUTHORITY" },
  RST: { id: "RST", name: "Rotterdam Shortsea Terminals", country: "NL", type: "TERMINAL_OPERATOR" }
};
