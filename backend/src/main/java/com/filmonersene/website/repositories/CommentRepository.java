package com.filmonersene.website.repositories;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import org.springframework.stereotype.Repository;


import com.filmonersene.website.entities.Comment;

@Repository
public interface CommentRepository extends JpaRepository<Comment, Long>{
	
	Page<Comment> findByMovieIdOrderByCreatedAtDesc(Long movieId, Pageable pageable);
	long countByMovieId(Long movieId);

	int countByUser_Id(Long userId);



}
