
## Model Context Protocol (MCP)

## 1. Normal LLM (Large Language Model)

An LLM is an AI model trained on a large amount of data to understand and generate human-like responses.

It generates responses based on its training knowledge and the context provided by the user.

### Architecture

```mermaid
flowchart LR
    A[User Input] --> B[LLM]
    B --> C[Generated Response]
```
### Example

**User:** What is the capital of India?

**LLM:** New Delhi.

### Limitations of Normal LLM

- Cannot independently access real-time information.
- Cannot directly access private databases.
- Cannot independently interact with external APIs.
- Cannot perform external actions such as sending emails or creating GitHub issues.
- Knowledge may be outdated.
- May generate incorrect information (hallucination).

For example, if a user asks _"What is the current temperature in Ahmedabad?"_, a standalone LLM cannot retrieve the live temperature.

**Solution → LLM with Tools**

---
# 2. LLM with Tools (Function Calling)

To overcome the limitations of a normal LLM, we integrate external tools into the AI application.

A **tool** is an external function that allows the AI application to retrieve information or perform a specific operation.

### Architecture

```mermaid
flowchart TB
    U[User Input] --> A[AI Application]
    A <--> L[LLM]
    A <--> T1[Weather API]
    A <--> T2[Wikipedia]
    A <--> T3[Database]
    A <--> T4[Web Search]
    A <--> T5[GitHub API]
    A --> O[Final Response]
```

### Examples of Tools

|Tool|Purpose|
|---|---|
|Weather API|Fetch live weather|
|Wikipedia|Retrieve information|
|GitHub API|Manage repositories|
|Database|Retrieve or update records|
|DuckDuckGo Search|Search the internet|
|arXiv|Search research papers|
|RAG system|Retrieve information from documents|
|Calculator|Perform mathematical calculations|

## How does an LLM with tools work?

Suppose the user asks:

> What is the current temperature in Ahmedabad?

### Working

1. User provides input to the AI application.
2. Application sends the user input and available tool definitions to the LLM.
3. LLM understands the requirement.
4. LLM selects the appropriate tool and generates its arguments.
5. Application executes the selected tool.
6. Tool returns the result to the application.
7. Application sends the result back to the LLM.
8. LLM generates the final response.

### Workflow

```mermaid
sequenceDiagram
    participant U as User
    participant A as AI Application
    participant L as LLM
    participant T as Weather Tool

    U->>A: Current temperature in Ahmedabad?
    A->>L: Question + Available tools
    L->>A: getWeather("Ahmedabad")
    A->>T: Execute function
    T-->>A: 30°C (example)
    A->>L: Provide tool result
    L-->>A: Generate response
    A-->>U: Temperature is 30°C
```

>**Important:** The LLM selects the tool and generates arguments. The application is responsible for executing the tool.

---
# 3. Limitations of LLM with Traditional Tool Integration

Although tool calling solves many limitations of standalone LLMs, it introduces integration and maintenance problems.

## 3.1 Manual Integration

Developers need to manually integrate external services into their applications.

For example:
```
function getWeather(city) {
    // Weather API integration
}

function getGithubRepos(user) {
    // GitHub API integration
}

function searchWikipedia(query) {
    // Wikipedia API integration
}
```

Every service requires its own implementation, authentication handling, parameters and response processing.

## 3.2 Lack of Standardization

Different external services have different:

- API endpoints
- Authentication mechanisms
- Request formats
- Response formats
- SDKs
- Error-handling mechanisms

Developers need to understand and manage each integration separately.

## 3.3 Code Duplication

Suppose three different AI applications require the same three external services.

Each application may need to implement its own integrations.

```mermaid
flowchart TB
    A[AI Application 1]
    B[AI Application 2]
    C[AI Application 3]

    G[GitHub]
    D[Database]
    W[Web Search]

    A --> G
    A --> D
    A --> W

    B --> G
    B --> D
    B --> W

    C --> G
    C --> D
    C --> W
```
The same integration logic may be repeated across multiple applications.

## 3.4 Maintenance Problem

Whenever an external service changes its API:

- Integration code may need modification.
- Multiple applications may require updates.
- Testing and maintenance effort increases.

## 3.5 Scalability Problem — M × N Problem

Suppose we have:

- **M** AI applications
- **N** external services

If each application independently integrates every service, the number of custom integrations can reach:

 $$ \boxed{M \times N}$$

|AI Applications|External Services|Custom Integrations|
|--:|--:|--:|
|3|3|9|
|5|10|50|
|10|20|200|
|100|100|10,000|

As the number of applications and services increases, integration complexity also increases.

**Solution → Model Context Protocol (MCP)**

---
# 4. What is MCP?

**MCP stands for Model Context Protocol.**

MCP is an open standard that defines a common way for AI applications to communicate with external tools, data sources and services.

It allows developers to create reusable integrations that can be used by multiple MCP-compatible AI applications.

### Main objectives

- Standardize communication.
- Reduce repetitive integration code.
- Enable tool discovery.
- Improve reusability.
- Simplify maintenance.
- Make external services accessible to different AI applications.

### Real-life analogy

MCP can be understood as a **USB-C standard for AI applications**.

Just as USB-C provides a common interface for connecting different devices, MCP provides a common interface for connecting AI applications with external capabilities.

---
# 5. Traditional Integration vs MCP Integration

## Without MCP

Every application may require separate integration logic for each service.

```mermaid
flowchart TB
    A[Claude Desktop]
    B[Cursor]
    C[Custom AI App]

    X[GitHub API]
    Y[Database]
    Z[Google Drive API]

    A --> X
    A --> Y
    A --> Z
    B --> X
    B --> Y
    B --> Z
    C --> X
    C --> Y
    C --> Z
```

## With MCP

Each application implements MCP client support, and each service can expose its functionality through a reusable MCP server.

```mermaid
flowchart TB
    A[Claude Desktop]
    B[Cursor]
    C[Custom AI App]

    A -->|MCP| X[GitHub MCP Server]
    A -->|MCP| Y[Database MCP Server]
    B -->|MCP| X
    B -->|MCP| Z[Drive MCP Server]
    C -->|MCP| X
    C -->|MCP| Y
    C -->|MCP| Z

    X --> G[GitHub API]
    Y --> D[(Database)]
    Z --> R[Google Drive API]
```

All applications use the same communication standard.

### M × N to M + N

In an ideal reusable integration architecture:

$$\boxed{M \times N \rightarrow M + N}$$

|Example|Without MCP|With MCP|
|---|--:|--:|
|3 applications, 3 services|9|6|
|5 applications, 10 services|50|15|
|10 applications, 20 services|200|30|
|100 applications, 100 services|10,000|200|

Here, \(M+N\) represents the number of reusable protocol implementations in this simplified model. Individual connections, configurations and permissions are still required.

---
# 6. Components of MCP Architecture

MCP follows a **client-server architecture** consisting of three main components.

1. MCP Host
2. MCP Client
3. MCP Server

## Complete architecture

```mermaid
flowchart TB
    U[User] --> H
    H <--> L[LLM]

    subgraph HOST["MCP Host — AI Application"]
        H[Application Logic]
        R[Combined Tool Registry]

        H <--> R

        R <--> C1[MCP Client 1]
        R <--> C2[MCP Client 2]
        R <--> C3[MCP Client 3]
    end

    C1 <-->|MCP| S1[GitHub MCP Server]
    C2 <-->|MCP| S2[Database MCP Server]
    C3 <-->|MCP| S3[Drive MCP Server]

    S1 <--> A[GitHub API]
    S2 <--> B[(Database)]
    S3 <--> D[Google Drive API]
```

## 6.1 MCP Host

The MCP host is the complete AI application through which the user interacts with the LLM and external services.

### Examples

- Claude Desktop
- Cursor
- VS Code with AI integration
- Custom AI application

### Responsibilities

- Receive user input.
- Communicate with the LLM.
- Create and manage MCP clients.
- Maintain available tool information.
- Manage permissions and approvals.
- Coordinate tool execution.
- Display the final response.

---
## 6.2 MCP Client

An MCP client is an internal software component of the MCP host responsible for communicating with a particular MCP server.

### Responsibilities

- Establish communication with an MCP server.
- Discover available tools.
- Send tool execution requests.
- Receive execution results.
- Handle MCP protocol messages.

### Important relationship

The host creates a dedicated MCP client instance for each MCP server connection.

|MCP Host|MCP Servers|MCP Client Instances|
|---|--:|--:|
|Claude Desktop|1|1|
|Claude Desktop|3|3|
|Claude Desktop|5|5|

The same client implementation can be used to create multiple client objects.

---

## 6.3 MCP Server

An MCP server is a program that exposes external functionality and data to MCP-compatible applications through the MCP protocol.

### Examples

|MCP Server|Example tools|
|---|---|
|GitHub MCP|`create_issue`, `list_commits`|
|Filesystem MCP|`read_file`, `write_file`|
|Database MCP|`execute_query`, `list_tables`|
|Google Drive MCP|`search_files`, `read_file`|
|Browser MCP|`navigate`, `click`|

_Tool names are illustrative._

### Responsibilities

- Expose available tools and data.
- Provide tool descriptions and input parameters.
- Receive execution requests.
- Interact with underlying APIs, databases or files.
- Return execution results.

MCP servers can be developed and maintained by service providers, third-party developers or individual application developers.

They can run locally or remotely. [modelcontextprotocol.io](https://modelcontextprotocol.io/docs/2026-07-28/learn/architecture?utm_source=chatgpt.com)

---

# 7. What Does an MCP Server Provide?

An MCP server can provide three main types of capabilities.

|Capability|Meaning|Example|
|---|---|---|
|**Tools**|Executable functions|Create a GitHub issue|
|**Resources**|Information available for reading|File content, database schema|
|**Prompts**|Reusable prompt templates|Code review instructions|

### 1. Tools

Allow the application to perform operations.

```
getWeather("Ahmedabad")
createIssue("Login Bug")
searchFiles("Assignment")
```

### 2. Resources

Provide contextual information to the application.

Examples include:

- Documents
- Database schemas
- Source code
- Configuration files

### 3. Prompts

Provide predefined and reusable instructions for specific tasks.

For example:

```
Review the given source code and identify
bugs, performance issues and improvements.
```

**Easy way to remember**

- Tools → Perform an action.
- Resources → Provide information.
- Prompts → Provide instructions.

---

# 8. How Does MCP Work?

The complete working of MCP can be divided into two phases.

## Phase 1 — Tool Discovery

This phase generally happens during connection setup or whenever tool information needs to be refreshed.

### Steps

1. MCP host reads the configured MCP servers.
2. Host creates an MCP client for each server.
3. Each client establishes communication with its server.
4. Each client requests available tools using `tools/list`.
5. Servers return tool names, descriptions and input parameters.
6. Host can combine this information into a tool registry.

```mermaid
sequenceDiagram
    participant H as MCP Host
    participant C1 as Client 1
    participant S1 as GitHub Server
    participant C2 as Client 2
    participant S2 as Database Server

    H->>C1: Discover tools
    C1->>S1: tools/list
    S1-->>C1: GitHub tools
    C1-->>H: Tool definitions

    H->>C2: Discover tools
    C2->>S2: tools/list
    S2-->>C2: Database tools
    C2-->>H: Tool definitions

    H->>H: Maintain combined tool registry
```
For example, the host may maintain the following information internally.

|Tool|Associated Client|Associated Server|
|---|---|---|
|`create_issue`|Client 1|GitHub|
|`list_commits`|Client 1|GitHub|
|`execute_query`|Client 2|Database|
|`search_files`|Client 3|Google Drive|

> Tool discovery does not need to happen for every user prompt. The host can cache tool information and refresh it when required.

---

## Phase 2 — Tool Selection and Execution

Suppose the user asks:

> Show me the last five commits of my DealFlow360 GitHub repository.

### Step 1 — User Input

The MCP host receives the user's question.

### Step 2 — Send Question and Tools to LLM

The host provides the LLM with:

- User question
- Relevant conversation context
- Available tool names
- Tool descriptions
- Required input parameters

### Step 3 — Tool Selection

The LLM understands the user's intention and requests the appropriate tool.

```
{
  "name": "list_commits",
  "arguments": {
    "repository": "DealFlow360",
    "limit": 5
  }
}
```

### Step 4 — Identify Corresponding MCP Client

The host checks its tool registry and identifies that `list_commits` belongs to the GitHub MCP client.

### Step 5 — Tool Execution

After checking permissions, the GitHub MCP client sends a `tools/call` request to the GitHub MCP server.

### Step 6 — External Service Interaction

The GitHub MCP server communicates with the GitHub API and retrieves the requested commits.

### Step 7 — Return Result

The result travels back through the following path.

**MCP Server → MCP Client → MCP Host → LLM**

### Step 8 — Final Response

The LLM processes the retrieved information and generates a human-readable response.

The host displays it to the user.

## Complete execution workflow

```mermaid
sequenceDiagram
    participant U as User
    participant H as MCP Host
    participant L as LLM
    participant C as MCP Client
    participant S as MCP Server

    U->>H: User question
    H->>L: Question + Tool definitions
    L-->>H: Selected tool + Arguments
    H->>H: Check permissions and identify client
    H->>C: Execute selected tool
    C->>S: tools/call
    S->>S: Access API or database
    S-->>C: Execution result
    C-->>H: Return result
    H->>L: Provide tool result
    L-->>H: Generate final answer
    H-->>U: Display response
```

---

# 9. Advantages and Limitations of MCP

### Advantages

- Standardized communication.
- Reusable integrations across applications.
- Dynamic tool discovery.
- Reduced code duplication.
- Easier maintenance.
- Supports local and remote servers.
- Supports multiple tools through a single server.

### Limitations

- Additional communication overhead.
- Requires MCP server configuration.
- Authentication and authorization are still required.
- Untrusted MCP servers can introduce security risks.
- Too many tool definitions can consume the LLM's context window.
- The LLM may still select an incorrect tool or generate incorrect arguments.

---
# 10. Important Points to Remember

- There is no compulsory centralized MCP server.
- One MCP host can manage multiple MCP clients.
- Each MCP client handles a dedicated server connection.
- One MCP server can expose multiple tools.
- One remote MCP server can communicate with multiple clients.
- The host can maintain a combined tool registry.
- Tool discovery is not compulsory for every user prompt.
- The LLM generally selects the appropriate tool.
- The MCP client communicates with the MCP server.
- The MCP server executes the requested operation.
- MCP does not eliminate the need for underlying APIs.
- MCP standardizes tool integration while function calling enables the model to request tool usage.
- MCP servers and tools or service is maintained by the service provider.
---
