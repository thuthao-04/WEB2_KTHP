package com.example.Cafe_management.controllers;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.Cafe_management.dto.MoveTableRequest;
import com.example.Cafe_management.dto.OrderItemRequest;
import com.example.Cafe_management.dto.OrderRequest;
import com.example.Cafe_management.dto.OrderStatusRequest;
import com.example.Cafe_management.models.CafeTable;
import com.example.Cafe_management.models.Order;
import com.example.Cafe_management.models.OrderItem;
import com.example.Cafe_management.models.Product;
import com.example.Cafe_management.models.User;
import com.example.Cafe_management.services.CafeTableService;
import com.example.Cafe_management.services.OrderItemService;
import com.example.Cafe_management.services.OrderService;
import com.example.Cafe_management.services.ProductService;
import com.example.Cafe_management.services.UserService;

@RestController()
@RequestMapping("/api")
public class ApiController {

    @Autowired
    private UserService userService;
    @Autowired
    private ProductService productService;
    @Autowired
    private CafeTableService tableService;
    @Autowired
    private OrderService orderService;
    @Autowired
    private OrderItemService itemService;

    //  USER 
    @PostMapping("/users")
    public User createUser(@RequestBody User user) {
        return userService.createUser(user);
    }

    @GetMapping("/users")
    public List<User> getAllUsers() {
        return userService.getAllUsers();
    }

    @GetMapping("/users/{id}")
    public User getUserById(@PathVariable Long id) {
        return userService.getUserById(id);
    }

    @PutMapping("/users/{id}")
    public User updateUser(@PathVariable Long id, @RequestBody User user) {
        return userService.updateUser(id, user);
    }

    @DeleteMapping("/users/{id}")
    public String deleteUser(@PathVariable Long id) {
        userService.deleteUser(id);
        return "Xóa user thành công với id = " + id;
    }
    //  PRODUCT 

    @GetMapping("/products")
    public List<Product> getAllProducts() {
        return productService.getAllProducts();
    }

    @GetMapping("/products/{id}")
    public ResponseEntity<Product> getProductById(@PathVariable Long id) {
        return productService.getProductById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/products")
    public Product createProduct(@RequestBody Product product) {
        return productService.createProduct(product);
    }

    @PutMapping("/products/{id}")
    public ResponseEntity<Product> updateProduct(@PathVariable Long id, @RequestBody Product productDetails) {
        try {
            return ResponseEntity.ok(productService.updateProduct(id, productDetails));
        } catch (Exception e) {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/products/{id}")
    public ResponseEntity<Void> deleteProduct(@PathVariable Long id) {
        productService.deleteProduct(id);
        return ResponseEntity.noContent().build();
    }
    // Loc san pham theo danh muc
    @GetMapping("/products/filter/{category}")
    public List<Product> getProductsByCategory(@PathVariable String category) {
        return productService.getProductsByCategory(category);
    }


    //  TABLE 
    @GetMapping("/tables")
    public List<CafeTable> getAllTables() {
        return tableService.getAllTables();
    }
    @GetMapping("/tables/{id}")
    public ResponseEntity<CafeTable> getTableById(@PathVariable Long id) {
        return tableService.getTableById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/tables")
    public CafeTable createTable(@RequestBody CafeTable table) {
        return tableService.createTable(table);
    }

    @PutMapping("/tables/{id}")
    public CafeTable updateTable(@PathVariable Long id, @RequestBody CafeTable table) {
        return tableService.updateTable(id, table);
    }

    @DeleteMapping("/tables/{id}")
    public ResponseEntity<?> deleteTable(@PathVariable Long id) {
        tableService.deleteTable(id);
        return ResponseEntity.ok("Deleted table successfully");
    }


    // ORDER 
    @GetMapping("/orders")
    public List<Order> getAllOrders() {
        return orderService.getAllOrders();
    }

    @GetMapping("/orders/{id}")
    public ResponseEntity<Order> getOrderById(@PathVariable Long id) {
        return orderService.getOrderById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/orders")
    public ResponseEntity<Order> createOrder(@RequestBody OrderRequest request) {
        CafeTable table = tableService.getTableById(request.getTableId())
                .orElseThrow(() -> new RuntimeException("Table not found"));
        User user = userService.getUserById(request.getUserId());

        Order order = new Order();
        order.setTable(table);
        order.setUser(user);
        order.setTotalAmount(request.getTotalAmount());
        order.setStatusOrder(Order.StatusOrder.valueOf(request.getStatusOrder().toUpperCase()));
        order.setOrderTime(java.time.LocalDateTime.now());

        Order savedOrder = orderService.createOrder(order);
        return ResponseEntity.ok(savedOrder);
    }

    @PutMapping("/orders/{id}")
    public ResponseEntity<Order> updateOrder(@PathVariable Long id, @RequestBody Order order) {
        Order updatedOrder = orderService.updateOrder(id, order);
        return ResponseEntity.ok(updatedOrder);
    }

    //   CẬP NHẬT TRẠNG THÁI
    @PutMapping("/orders/{id}/status")
    public ResponseEntity<?> updateOrderStatus(@PathVariable Long id, @RequestBody OrderStatusRequest request) {
        try {
            if (request.getStatus() == null || request.getStatus().isEmpty()) {
                return ResponseEntity.badRequest().body(" Status is required");
            }

            Order.StatusOrder newStatus = Order.StatusOrder.valueOf(request.getStatus().toUpperCase());
            Order updatedOrder = orderService.updateOrderStatus(id, newStatus);

            return ResponseEntity.ok(updatedOrder);

        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(" Invalid status. Use one of: PENDING, SERVED, PAID, CANCELED");
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("❌ " + e.getMessage());
        }
    }

    @DeleteMapping("/orders/{id}")
    public ResponseEntity<Void> deleteOrder(@PathVariable Long id) {
        orderService.deleteOrder(id);
        return ResponseEntity.noContent().build();
    }
    // LẤY ORDER THEO TABLE
    @GetMapping("/orders/table/{tableId}")
    public List<Order> getOrdersByTable(@PathVariable Long tableId) {
        return orderService.getOrdersByTable(tableId);
    }
    // Di chuyển các món cua bàn
    @PutMapping("/orders/{orderId}/move-table")
    public ResponseEntity<?> moveOrderToAnotherTable(
            @PathVariable Long orderId,
            @RequestBody MoveTableRequest request) {

        try {
            Order movedOrder = orderService.moveOrderToAnotherTable(orderId, request.getToTableId());
            return ResponseEntity.ok(" Moved order " + orderId +
                    " from table " + request.getFromTableId() +
                    " to table " + request.getToTableId());
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        }
    }


    // ORDER ITEMS 
    @GetMapping("/order-items")
    public List<OrderItem> getAllItems() {
        return itemService.getAllItems();
    }

    @GetMapping("/order/{orderId}/items")
    public List<OrderItem> getItemsByOrder(@PathVariable Long orderId) {
        return itemService.getItemsByOrder(orderId);
    }

    @PostMapping("/orders/{orderId}/items")
    public OrderItem addItem(
            @PathVariable Long orderId,
            @RequestBody OrderItemRequest request) {
        return itemService.addItemToOrder(orderId, request.getProductId(), request.getQuantity());
    }
    @PutMapping("/order-items/{id}")
    public ResponseEntity<OrderItem> updateItem(
            @PathVariable Long id,
            @RequestBody OrderItemRequest request
    ) {
        OrderItem updated = itemService.updateItem(id, request.getProductId(), request.getQuantity());
        return ResponseEntity.ok(updated);
    }

    @DeleteMapping("/order-items/{id}")
    public ResponseEntity<?> deleteItem(@PathVariable Long id) {
        itemService.removeItem(id);
        return ResponseEntity.ok("Deleted order item successfully");
    }
    @GetMapping("/users/{userId}/order-items")
    public ResponseEntity<?> getOrderItemsByUser(@PathVariable Long userId) {
        List<OrderItem> items = itemService.getItemsByUser(userId);

        if (items.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("⚠ Người dùng ID = " + userId + " chưa gọi món nào.");
        }

        return ResponseEntity.ok(items);
    }


}