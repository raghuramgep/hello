create database gep
use gep

create table deptt(deptid int primary key, name varchar(20),budget float)

create table emp(code int primary key, name varchar(20), 
salary int ,deptid int foreign key references deptt(deptid))