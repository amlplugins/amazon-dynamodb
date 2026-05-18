/**
 * @amlplugins/amazon-dynamodb
 *
 * Thin namespaced re-export of the native @aws-sdk/client-dynamodb SDK.
 *
 * Symmetry rule (.claude/rules/definitions/ageni.md): every @amlplugins/google-*
 * package shares this shape — a single root index re-exporting the wrapped
 * vendor SDK with zero domain modeling on top.
 *
 * Amazon DynamoDB — NoSQL key-value/document database with global tables, streams, transactions.
 */

import * as _sdk from "@aws-sdk/client-dynamodb";
export * from "@aws-sdk/client-dynamodb";
export { _sdk as sdk };
export default _sdk;

import * as _secondary from "@aws-sdk/lib-dynamodb";
export * as secondary from "@aws-sdk/lib-dynamodb";
export { _secondary };
