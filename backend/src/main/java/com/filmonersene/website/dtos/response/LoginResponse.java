package com.filmonersene.website.dtos.response;

import org.springframework.security.core.GrantedAuthority;

import java.util.Collection;

public record LoginResponse(String username,
                            Collection<? extends GrantedAuthority> roles) {

}
